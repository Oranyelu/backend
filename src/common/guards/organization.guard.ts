import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OrganizationGuard implements CanActivate {
    constructor(private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = request.user; // Set by JwtAuthGuard
        const orgId = request.headers['x-org-id'];

        if (!user || !orgId) return false;

        const member = await this.prisma.organizationMember.findUnique({
            where: {
                userId_organizationId: {
                    userId: user.sub, // payload sub from JWT
                    organizationId: orgId,
                },
            },
        });

        if (!member || member.status !== 'ACTIVE') throw new UnauthorizedException('Not a member of this organization');

        // Attach member role to request for RBAC
        request.member = member;
        return true;
    }
}
